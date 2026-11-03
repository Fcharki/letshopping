import Product from "../models/productModel.js";
import Category from "../models/categoryModel.js";

const DAY = 24 * 60 * 60 * 1000;
const MAX_PRODUCTS = 12;

const imageFor = (name) =>
  `https://placehold.co/600x600?text=${encodeURIComponent(name)}`;

const CATALOG = {
  Electronics: [
    {
      name: "Aurora Wireless Earbuds",
      description:
        "Compact true-wireless earbuds with noise isolation, touch controls, and a 24-hour charging case.",
      price: 59.99,
      discount: 20,
      stockQuantity: 80,
    },
    {
      name: "Pulse Bluetooth Speaker",
      description:
        "Portable waterproof speaker with rich bass, a built-in microphone, and 12 hours of playback.",
      price: 44.99,
      discount: 15,
      stockQuantity: 60,
    },
  ],
  Fashion: [
    {
      name: "Everyday Cotton Tee",
      description:
        "Soft breathable cotton t-shirt with a relaxed fit that works for any casual outfit.",
      price: 19.99,
      discount: 10,
      stockQuantity: 120,
    },
    {
      name: "Classic Denim Jacket",
      description:
        "Timeless mid-weight denim jacket with a button front and durable double stitching.",
      price: 69.99,
      discount: 25,
      stockQuantity: 45,
    },
  ],
  "Home & Kitchen": [
    {
      name: "Ceramic Pour-Over Set",
      description:
        "Hand-finished ceramic dripper and carafe set for a clean, flavorful cup of coffee.",
      price: 39.99,
      discount: 15,
      stockQuantity: 55,
    },
    {
      name: "Non-Stick Cookware Trio",
      description:
        "Three-piece non-stick set with heat-resistant handles and even heat distribution.",
      price: 89.99,
      discount: 30,
      stockQuantity: 35,
    },
  ],
  "Beauty & Health": [
    {
      name: "Vitamin C Glow Serum",
      description:
        "Brightening daily serum with vitamin C and hyaluronic acid for a radiant complexion.",
      price: 24.99,
      discount: 20,
      stockQuantity: 90,
    },
    {
      name: "Hydrating Face Mask Set",
      description:
        "Five soothing sheet masks packed with aloe and green tea to refresh tired skin.",
      price: 17.99,
      discount: 10,
      stockQuantity: 110,
    },
  ],
  "Sports & Outdoors": [
    {
      name: "Trail Running Shoes",
      description:
        "Lightweight trail shoes with grippy outsoles and breathable mesh uppers.",
      price: 84.99,
      discount: 20,
      stockQuantity: 50,
    },
    {
      name: "Insulated Water Bottle",
      description:
        "Double-wall stainless steel bottle that keeps drinks cold for 24 hours or hot for 12.",
      price: 27.99,
      discount: 15,
      stockQuantity: 75,
    },
  ],
  "Toys & Games": [
    {
      name: "Wooden Puzzle Set",
      description:
        "Colorful wooden puzzle collection that builds problem-solving skills for young learners.",
      price: 29.99,
      discount: 10,
      stockQuantity: 65,
    },
    {
      name: "Family Board Game Night",
      description:
        "Fast-paced strategy board game for two to six players, ages eight and up.",
      price: 34.99,
      discount: 15,
      stockQuantity: 70,
    },
  ],
};

const genericProducts = (categoryName) => [
  {
    name: `${categoryName} Essentials`,
    description: `Hand-picked everyday favourites from our ${categoryName} collection.`,
    price: 24.99,
    discount: 10,
    stockQuantity: 60,
  },
  {
    name: `${categoryName} Premium Pick`,
    description: `A customer favourite from our ${categoryName} collection.`,
    price: 49.99,
    discount: 15,
    stockQuantity: 45,
  },
];

export const seedProducts = async () => {
  try {
    const existingCount = await Product.estimatedDocumentCount();

    if (existingCount > 0) {
      console.log(
        `Product seeding skipped: ${existingCount} ${
          existingCount === 1 ? "product" : "products"
        } already exist.`
      );
      return [];
    }

    const categories = await Category.find({}).sort({ name: 1 }).lean();

    if (categories.length === 0) {
      console.warn("Product seeding skipped: no categories available.");
      return [];
    }

    const now = new Date();
    const discountStartDate = new Date(now.getTime() - DAY);
    const discountEndDate = new Date(now.getTime() + 30 * DAY);

    const products = [];

    for (const category of categories) {
      if (products.length >= MAX_PRODUCTS) break;

      const templates = CATALOG[category.name] || genericProducts(category.name);

      for (const template of templates) {
        if (products.length >= MAX_PRODUCTS) break;

        products.push({
          ...template,
          categoryName: category.name,
          imageURL: imageFor(template.name),
          discountStartDate,
          discountEndDate,
        });
      }
    }

    const created = await Product.insertMany(products, { ordered: false });
    console.log(`Seeded ${created.length} products.`);
    return created;
  } catch (error) {
    if (error.code === 11000) {
      console.warn("Product seeding skipped existing duplicates.");
      return [];
    }
    console.error("Product seeding failed:", error.message);
    return [];
  }
};
