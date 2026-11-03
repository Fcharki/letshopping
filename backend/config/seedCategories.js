import Category from "../models/categoryModel.js";

const DEFAULT_CATEGORIES = [
  { name: "Electronics", description: "Phones, laptops, audio, and accessories." },
  { name: "Fashion", description: "Clothing, shoes, and accessories." },
  { name: "Home & Kitchen", description: "Furniture, cookware, and home essentials." },
  { name: "Beauty & Health", description: "Skincare, cosmetics, and personal care." },
  { name: "Sports & Outdoors", description: "Fitness, outdoor gear, and equipment." },
  { name: "Toys & Games", description: "Toys, games, and hobbies." },
];

const placeholderImage = (name) =>
  `https://placehold.co/400x400?text=${encodeURIComponent(name)}`;

// Seeds a starter set of categories the first time the collection is empty.
// Set SEED_CATEGORIES to a comma-separated list to customise the names.
export const seedCategories = async () => {
  try {
    const existingCount = await Category.estimatedDocumentCount();

    if (existingCount > 0) {
      console.log(
        `Category seeding skipped: ${existingCount} ${
          existingCount === 1 ? "category" : "categories"
        } already exist.`
      );
      return [];
    }

    const customNames = (process.env.SEED_CATEGORIES || "")
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean);

    const source = customNames.length
      ? customNames.map((name) => ({ name }))
      : DEFAULT_CATEGORIES;

    const categories = source.map((category) => ({
      ...category,
      description:
        category.description || `Browse our ${category.name} products.`,
      imageURL: category.imageURL || placeholderImage(category.name),
    }));

    const created = await Category.insertMany(categories, { ordered: false });
    console.log(`Seeded ${created.length} product categories.`);
    return created;
  } catch (error) {
    if (error.code === 11000) {
      console.warn("Category seeding skipped existing duplicates.");
      return [];
    }
    console.error("Category seeding failed:", error.message);
    return [];
  }
};
